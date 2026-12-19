import { Component, input } from '@angular/core';

@Component({
  selector: 'app-service-blueprint',
  standalone: true,
  template: `
    <div class="qs-bp-canvas" [attr.data-service]="serviceId()">
      <div class="qs-bp-grid" aria-hidden="true"></div>
      <div class="qs-bp-glow" aria-hidden="true"></div>

      @switch (serviceId()) {
        @case ('custom-software') {
          <div class="qs-bp-scene qs-bp-stack">
            <div class="qs-bp-tier qs-bp-tier--top">
              <span class="qs-bp-dot"></span>
              <strong>{{ isRtl() ? 'طبقة الواجهة والتجربة' : 'Presentation Layer' }}</strong>
              <code class="ltr-text">Web · Desktop · API</code>
            </div>
            <div class="qs-bp-connector" aria-hidden="true">
              <span class="qs-bp-pulse"></span>
            </div>
            <div class="qs-bp-tier qs-bp-tier--accent">
              <span class="qs-bp-dot qs-bp-dot--copper"></span>
              <strong>{{ isRtl() ? 'محرك منطق الأعمال المخصّص' : 'Custom Business Core' }}</strong>
              <code class="ltr-text">Domain · Auth · Rules</code>
            </div>
            <div class="qs-bp-connector" aria-hidden="true">
              <span class="qs-bp-pulse qs-bp-pulse--delay"></span>
            </div>
            <div class="qs-bp-tier">
              <span class="qs-bp-dot"></span>
              <strong>{{ isRtl() ? 'البيانات والتكاملات الآمنة' : 'Data & Integrations' }}</strong>
              <code class="ltr-text">SQL · Sync · Audit</code>
            </div>
          </div>
        }

        @case ('mobile-apps') {
          <div class="qs-bp-scene qs-bp-mobile">
            <div class="qs-bp-chip qs-bp-chip--start">
              <span class="qs-bp-dot qs-bp-dot--copper"></span>
              <span class="ltr-text">iOS · Android</span>
            </div>

            <div class="qs-bp-phone">
              <div class="qs-bp-phone-notch"></div>
              <div class="qs-bp-phone-head">
                <span class="qs-bp-bar qs-bp-bar--short"></span>
                <span class="qs-bp-badge-mini ltr-text">60fps</span>
              </div>
              <div class="qs-bp-phone-hero">
                <span class="qs-bp-bar qs-bp-bar--copper"></span>
                <span class="qs-bp-bar"></span>
              </div>
              <div class="qs-bp-phone-cards">
                <i></i><i></i>
              </div>
              <div class="qs-bp-phone-nav">
                <i class="is-on"></i><i></i><i></i>
              </div>
            </div>

            <div class="qs-bp-chip qs-bp-chip--end">
              <span class="qs-bp-dot qs-bp-dot--live"></span>
              <span>{{ isRtl() ? 'مزامنة لحظية' : 'Real-Time Sync' }}</span>
            </div>
          </div>
        }

        @case ('web-dev') {
          <div class="qs-bp-scene qs-bp-web">
            <div class="qs-bp-browser">
              <div class="qs-bp-browser-bar ltr-text">
                <span class="qs-bp-win-dots"><i></i><i></i><i></i></span>
                <span class="qs-bp-url">quicksoft.app</span>
                <span class="qs-bp-status-tag">RTL / LTR</span>
              </div>
              <div class="qs-bp-browser-body">
                <div class="qs-bp-web-col">
                  <span class="qs-bp-bar qs-bp-bar--copper"></span>
                  <span class="qs-bp-bar"></span>
                  <span class="qs-bp-bar qs-bp-bar--short"></span>
                  <div class="qs-bp-web-metrics ltr-text">
                    <span><b>99</b> Speed</span>
                    <span><b>100</b> SEO</span>
                  </div>
                </div>
                <div class="qs-bp-web-preview">
                  <div class="qs-bp-wire-box"></div>
                  <div class="qs-bp-wire-row"><i></i><i></i></div>
                </div>
              </div>
            </div>
          </div>
        }

        @case ('enterprise') {
          <div class="qs-bp-scene qs-bp-erp">
            <div class="qs-bp-erp-sat qs-bp-erp-sat--1">
              <span>{{ isRtl() ? 'المالية' : 'Finance' }}</span>
            </div>
            <div class="qs-bp-erp-sat qs-bp-erp-sat--2">
              <span>{{ isRtl() ? 'العمليات' : 'Operations' }}</span>
            </div>
            <div class="qs-bp-erp-core">
              <span class="qs-bp-core-ring"></span>
              <strong class="ltr-text">ERP</strong>
              <small>{{ isRtl() ? 'نواة موحّدة' : 'Unified Core' }}</small>
            </div>
            <div class="qs-bp-erp-sat qs-bp-erp-sat--3">
              <span>{{ isRtl() ? 'الموارد' : 'HR & Roles' }}</span>
            </div>
            <div class="qs-bp-erp-sat qs-bp-erp-sat--4">
              <span>{{ isRtl() ? 'التقارير' : 'Analytics' }}</span>
            </div>
          </div>
        }

        @case ('ui-ux') {
          <div class="qs-bp-scene qs-bp-design">
            <div class="qs-bp-ds-card qs-bp-ds-type">
              <span class="qs-bp-ds-kicker ltr-text">TYPE SYSTEM</span>
              <strong>{{ isRtl() ? 'أب · Aa' : 'Aa · أب' }}</strong>
              <span class="qs-bp-ds-sub ltr-text">IBM Plex · Inter</span>
            </div>
            <div class="qs-bp-ds-card qs-bp-ds-tokens">
              <span class="qs-bp-ds-kicker ltr-text">TOKENS</span>
              <div class="qs-bp-swatches">
                <i style="background:#132A2E" title="#132A2E"></i>
                <i style="background:#D4882A" title="#D4882A"></i>
                <i style="background:#E5A44F" title="#E5A44F"></i>
                <i style="background:#F6F8F7" title="#F6F8F7"></i>
              </div>
              <div class="qs-bp-ds-btn">
                <span>{{ isRtl() ? 'مكوّن تفاعلي' : 'UI Component' }}</span>
              </div>
            </div>
          </div>
        }

        @case ('automation') {
          <div class="qs-bp-scene qs-bp-flow">
            <div class="qs-bp-node">
              <span class="qs-bp-node-num ltr-text">01</span>
              <strong>{{ isRtl() ? 'إدخال الحدث' : 'Trigger' }}</strong>
              <small>{{ isRtl() ? 'طلب أو قيد' : 'Event / Input' }}</small>
            </div>
            <div class="qs-bp-track" aria-hidden="true">
              <span class="qs-bp-runner"></span>
            </div>
            <div class="qs-bp-node qs-bp-node--accent">
              <span class="qs-bp-node-num ltr-text">02</span>
              <strong>{{ isRtl() ? 'محرك القواعد' : 'Smart Rule' }}</strong>
              <small>{{ isRtl() ? 'تحقق ومعالجة' : 'Validate & Route' }}</small>
            </div>
            <div class="qs-bp-track" aria-hidden="true">
              <span class="qs-bp-runner qs-bp-runner--delay"></span>
            </div>
            <div class="qs-bp-node">
              <span class="qs-bp-node-num ltr-text">03</span>
              <strong>{{ isRtl() ? 'تنفيذ فوري' : 'Auto Sync' }}</strong>
              <small>{{ isRtl() ? 'إشعار وتحديث' : 'Notify & Log' }}</small>
            </div>
          </div>
        }

        @case ('database') {
          <div class="qs-bp-scene qs-bp-db">
            <div class="qs-bp-table">
              <div class="qs-bp-table-head ltr-text">
                <span>accounts</span>
                <em>PK</em>
              </div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>id · uuid</span></div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>org_id · idx</span></div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>status · enum</span></div>
            </div>

            <div class="qs-bp-rel-bridge" aria-hidden="true">
              <span class="qs-bp-rel-tag ltr-text">1 : N</span>
            </div>

            <div class="qs-bp-table qs-bp-table--accent">
              <div class="qs-bp-table-head ltr-text">
                <span>ledger_ops</span>
                <em>FK</em>
              </div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>op_id · uuid</span></div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>account_id</span></div>
              <div class="qs-bp-table-row ltr-text"><i></i><span>ACID · 99.9%</span></div>
            </div>
          </div>
        }

        @default {
          <div class="qs-bp-scene qs-bp-roadmap">
            <div class="qs-bp-step qs-bp-step--1">
              <span class="qs-bp-step-dot"></span>
              <strong class="ltr-text">01</strong>
              <span>{{ isRtl() ? 'تشخيص وتحليل' : 'Discovery' }}</span>
            </div>
            <div class="qs-bp-step qs-bp-step--2">
              <span class="qs-bp-step-dot qs-bp-step-dot--copper"></span>
              <strong class="ltr-text">02</strong>
              <span>{{ isRtl() ? 'معمارية القرار' : 'Architecture' }}</span>
            </div>
            <div class="qs-bp-step qs-bp-step--3">
              <span class="qs-bp-step-dot qs-bp-step-dot--live"></span>
              <strong class="ltr-text">03</strong>
              <span>{{ isRtl() ? 'خارطة التوسّع' : 'Scale Plan' }}</span>
            </div>
          </div>
        }
      }
    </div>
  `,
})
export class ServiceBlueprintComponent {
  readonly serviceId = input.required<string>();
  readonly isRtl = input<boolean>(true);
}
